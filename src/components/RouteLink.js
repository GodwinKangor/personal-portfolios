// A link to a route like "#/cs/work". Clicking it again when the URL already
// matches fires no hashchange, so scroll to the section by hand.
export const RouteLink = ({ href, onClick, children, ...rest }) => {
  const handleClick = (event) => {
    onClick?.(event);
    if (window.location.hash !== href) return;
    event.preventDefault();
    const section = href.split("/")[2];
    const target = section && document.getElementById(section);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
