export default function Button({ children, tone = 'primary', type = 'button', ...props }) {
  return (
    <button className={'button button--' + tone} type={type} {...props}>
      {children}
    </button>
  );
}
