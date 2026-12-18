import { Link } from 'react-router-dom';
import type { ComponentProps } from 'react';
import { directoryPath } from './siteRoutes';

export function SiteLink({ to, ...props }: ComponentProps<typeof Link>) {
  if (typeof to === 'string' && to.startsWith('/') && !to.startsWith('//')) {
    const suffix = to.search(/[?#]/);
    const path = suffix === -1 ? to : to.slice(0, suffix);
    to = directoryPath(path) + (suffix === -1 ? '' : to.slice(suffix));
  }

  return <Link to={to} {...props} />;
}
