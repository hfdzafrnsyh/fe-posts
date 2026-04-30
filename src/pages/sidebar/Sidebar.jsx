const Sidebar = () => {
    return(
        <>
                {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white p-6">
        <h1 className="text-xl font-bold mb-8">Admin Panel</h1>

        <nav className="space-y-3 text-sm">
          <a href="/home" className="block hover:bg-indigo-600 p-2 rounded">Dashboard</a>
          <a href="/user" className="block hover:bg-indigo-600 p-2 rounded">Users</a>
        </nav>
      </aside>
        </>
    )
}

export default Sidebar;