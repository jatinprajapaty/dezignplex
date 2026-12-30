import SmartLink from '../components/SmartLink';
import { useTitle } from '../hooks/useTitle';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <section className="notfound">
      <p className="notfound__code">404</p>
      <h1>This page doesn't exist</h1>
      <SmartLink href="/" className="btn btn--blue btn--lg"><span className="btn__roll"><span data-text="Back to home">Back to home</span></span></SmartLink>
    </section>
  );
}
