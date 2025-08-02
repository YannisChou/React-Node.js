export function layout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>My React App</h1>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>&copy; 2023 My React App</p>
      </footer>
    </div>
  );
}