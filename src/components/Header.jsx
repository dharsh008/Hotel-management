import { Link, NavLink } from 'react-router-dom';
import { Building2, Plus } from 'lucide-react';

export default function Header({
  breadcrumb = 'Hotels / Directory',
  bannerTitle = 'Hotel Management Dashboard',
  bannerSubtitle = 'Manage hotel listings, pricing, descriptions, and map coordinates.'
}) {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Hotel Management Home">
            <span className="brand-mark" aria-hidden="true">
              <Building2 size={20} strokeWidth={2.2} />
            </span>
            <span className="brand-text">
              <strong>Hotel Management</strong>
            </span>
          </Link>

          <nav className="header-nav" aria-label="Primary navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Hotel Listings
            </NavLink>
            <NavLink to="/hotels/new" className="nav-add">
              <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
              <span>Add New Hotel</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <div className="blue-band">
        <div className="container">
          <div className="breadcrumbs" aria-label="Breadcrumb">
            <span>Home</span>
            <span aria-hidden="true">/</span>
            <span>{breadcrumb}</span>
          </div>
          <h1>{bannerTitle}</h1>
          <p>{bannerSubtitle}</p>
        </div>
      </div>
    </>
  );
}
