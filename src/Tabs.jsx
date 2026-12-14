// The buttons at the top. The active tab is controlled from App.jsx
function Tabs({ tabs, activeTab, onChange }) {
  return (
    <nav className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={activeTab === tab.id ? "tab-btn active" : "tab-btn"}
          onClick={() => onChange(tab.id)}
        >
          {tab.name}
        </button>
      ))}
    </nav>
  );
}

export default Tabs;
