import './Dev.css'

export default function Dev() {
  const blogs = [
    {
      id: 1,
      title: 'Building a React Navigation System',
      subtitle: 'Learn how to create a flexible and reusable navigation component',
      date: 'Feb 18, 2026'
    },
    {
      id: 2,
      title: 'CSS Grid for Modern Layouts',
      subtitle: 'Master CSS Grid to build responsive layouts without frameworks',
      date: 'Feb 15, 2026'
    },
    {
      id: 3,
      title: 'JavaScript ES6 Features You Should Know',
      subtitle: 'Explore arrow functions, destructuring, and more modern JS syntax',
      date: 'Feb 12, 2026'
    },
    {
      id: 4,
      title: 'Web Performance Optimization',
      subtitle: 'Tips and tricks to make your web apps faster and more efficient',
      date: 'Feb 10, 2026'
    },
    {
      id: 5,
      title: 'API Design Best Practices',
      subtitle: 'Create scalable and maintainable APIs for your applications',
      date: 'Feb 8, 2026'
    },
    {
      id: 6,
      title: 'Testing React Components',
      subtitle: 'Write unit and integration tests for your React components',
      date: 'Feb 5, 2026'
    }
  ]

  return (
    <section className="dev-container">
      <div className="dev-wrapper">
        <div className="blog-grid">
          {blogs.map(blog => (
            <div key={blog.id} className="blog-box">
              <div>
                <h3>{blog.title}</h3>
                <p className="subtitle">{blog.subtitle}</p>
              </div>
              <p className="date">{blog.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
