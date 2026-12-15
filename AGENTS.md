# Architecture rules
- Innovative Tools initializes its raw-HTML carousel in a page-scoped effect with listener cleanup; embedded HTML scripts do not execute through React and CMS text updates replace the markup.
- Redesign blog articles use raw HTML through RedesignPage with explicit React routes; this preserves the shared site layout and article styling.
- Article and home-page images live in public/redesign-assets, not Lovable Assets; www.acespdsi.org is served by Vercel, which cannot serve /__l5e asset URLs.
- Campaign webinar pages use RedesignLayout with explicit React routes and shared session data; this preserves site navigation while keeping each registration choice testable.
- Digital tools availability uses one page-scoped clock hook and shared instant-based filtering; React anchor click handlers reuse the installed GA tag without new analytics configuration, keeping expiry and click-only tracking isolated from other pages.