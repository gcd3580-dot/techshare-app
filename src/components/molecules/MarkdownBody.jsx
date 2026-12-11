import Markdown from 'react-markdown';

export default function MarkdownBody({ content }) {
  return <div className="markdown"><Markdown>{content}</Markdown></div>;
}
