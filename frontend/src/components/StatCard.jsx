function StatCard({ title, value, description }) {
    return (
      <div className="stat-card">
        <span className="stat-title">{title}</span>
  
        <strong className="stat-value">
          {value}
        </strong>
  
        <span className="stat-description">
          {description}
        </span>
      </div>
    );
  }
  
  export default StatCard;