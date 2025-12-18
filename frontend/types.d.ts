// Type declarations for CSS imports
// This file resolves TypeScript errors for CSS side-effect imports

declare module '*.css';
declare module '*.scss';
declare module '*.sass';
declare module '*.less';

// Specific declaration for globals.css
declare module './globals.css';