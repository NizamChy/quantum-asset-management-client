export const Footer = () => (
  <footer className="mt-10 border-t bg-card">
    <div className="mx-auto flex max-w-screen-xl flex-col gap-2 px-4 py-6 text-sm md:flex-row md:justify-between">
      <p>&copy; {new Date().getFullYear()} Nizam Chowdhury</p>
      <p>
        Questions?{" "}
        <a href="mailto:nizam.chy.cs@gmail.com" className="font-semibold text-primary underline">
          nizam.chy.cs@gmail.com
        </a>
      </p>
    </div>
  </footer>
);
