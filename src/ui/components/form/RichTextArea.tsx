import { FC, PropsWithChildren, useMemo, useRef } from 'react';

import { CKEditor } from '@ckeditor/ckeditor5-react';
import {
  AutoLink,
  Bold,
  DecoupledEditor,
  Essentials,
  Heading,
  Italic,
  Link,
  Markdown,
  Mention,
  MentionConfig,
  Paragraph,
  TextTransformation,
  Underline,
} from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';

import { cn } from 'utils/helpers';

export interface RichTextAreaProps extends PropsWithChildren {
  value: string;
  disabled?: boolean;
  hideToolbar?: boolean;
  placeholder?: string;
  toolbar?: string[];
  mention?: MentionConfig;
  markdown?: boolean;
  removeLink?: boolean;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

const RichTextArea: FC<RichTextAreaProps> = ({
  children,
  disabled,
  hideToolbar,
  markdown,
  mention,
  onBlur,
  onChange,
  onFocus,
  placeholder,
  removeLink = false,
  toolbar = [],
  value,
}) => {
  const toolbarRef = useRef<HTMLDivElement>(null);

  const editorConfig = useMemo(() => {
    return {
      licenseKey: 'GPL',
      link: {
        addTargetToExternalLinks: true,
        defaultProtocol: 'https://',
      },
      mention,
      placeholder,
      plugins: [
        AutoLink,
        Bold,
        Essentials,
        Heading,
        Italic,
        Link,
        Mention,
        Paragraph,
        TextTransformation,
        Underline,
        ...(markdown ? [Markdown] : []),
      ],
      toolbar: [
        'heading',
        '|',
        'bold',
        'italic',
        'underline',
        ...(!removeLink ? ['link'] : []),
        ...toolbar,
      ],
    };
  }, [markdown, mention, placeholder, removeLink, toolbar]);

  return (
    <div className={cn('rich-text-container', !hideToolbar && 'pb-8')}>
      <CKEditor
        config={editorConfig}
        data={value}
        disabled={disabled}
        editor={DecoupledEditor}
        onBlur={onBlur}
        onChange={(_, editor) => onChange?.(editor.getData())}
        onFocus={onFocus}
        onReady={(editor) => {
          if (toolbarRef.current && !hideToolbar) {
            toolbarRef.current.appendChild(
              editor.ui.view.toolbar.element as Node,
            );
          }
        }}
      />
      {children}
      <div
        className="rich-text-toolbar flex w-full items-center"
        ref={toolbarRef}
      />
    </div>
  );
};

export default RichTextArea;
