import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TopicHtmlNotesSection } from './TopicHtmlNotesSection';
import { TopicHtmlNoteAttachment } from '../../types/syllabus';

vi.mock('../../context/ThemeContext', () => ({
  useTheme: () => ({ isDark: false, theme: 'light' })
}));

vi.mock('../../utils/soundEffects', () => ({
  soundManager: {
    playClick: vi.fn(),
    playCompleteChime: vi.fn()
  }
}));

describe('TopicHtmlNotesSection', () => {
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    });
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.removeAttribute('open');
    });
  });

  it('allows pasting an HTML note and saves it with safe preview metadata', async () => {
    const onAddHtmlNote = vi.fn();

    render(
      <TopicHtmlNotesSection
        topicId="topic-1"
        topicName="Percentage"
        htmlNotes={[]}
        onAddHtmlNote={onAddHtmlNote}
        onDeleteHtmlNote={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /^\+ Paste HTML$/i }));
    fireEvent.change(screen.getByPlaceholderText(/Quick Revision Sheet/i), {
      target: { value: 'Ratio Sheet' }
    });
    fireEvent.change(screen.getByPlaceholderText(/Paste your complete HTML/i), {
      target: { value: '<h2>Important Rules</h2><script>alert(1)</script><p>1/8 = 12.5%</p>' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Save HTML Note/i }));

    await waitFor(() => {
      expect(onAddHtmlNote).toHaveBeenCalledTimes(1);
    });

    const added = onAddHtmlNote.mock.calls[0][0] as TopicHtmlNoteAttachment;
    expect(added.title).toBe('Ratio Sheet');
    expect(added.sourceType).toBe('pasted');
    expect(added.inlineHtml).toContain('Important Rules');
    expect(added.previewText).toContain('1/8 = 12.5%');
    expect(added.previewText).not.toContain('alert');
  });

  it('opens an attached HTML note inside the sandboxed in-app reader dialog', async () => {
    const sampleNote: TopicHtmlNoteAttachment = {
      id: 'html_1',
      title: 'Geometry Theorems',
      fileName: 'geometry.html',
      fileSize: 512,
      addedAt: '2026-12-10T03:00:00.000Z',
      sourceType: 'file',
      previewText: 'Pythagoras and Triangle rules',
      inlineHtml: '<h1>Triangles</h1><script>evil()</script><p>Sum of angles is 180°</p>'
    };

    render(
      <TopicHtmlNotesSection
        topicId="topic-2"
        topicName="Geometry"
        subjectName="Quant"
        chapterName="Mensuration"
        htmlNotes={[sampleNote]}
        onAddHtmlNote={vi.fn()}
        onDeleteHtmlNote={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Open Note/i }));

    await waitFor(() => {
      const iframe = screen.getByTitle('Geometry Theorems') as HTMLIFrameElement;
      expect(iframe.tagName).toBe('IFRAME');
      expect(iframe.getAttribute('sandbox')).toBe('');
      const srcDoc = iframe.getAttribute('srcdoc') || '';
      expect(srcDoc).toContain('Sum of angles is 180°');
      expect(srcDoc).not.toContain('<script');
    });
  });
});
