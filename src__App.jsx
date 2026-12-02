const courses = [
  { id: 1, title: 'Node.js', text: 'Server-side JavaScript' },
  { id: 2, title: 'MongoDB', text: 'NoSQL database' },
  { id: 3, title: 'React', text: 'Frontend library' }
];

export default function App() {
  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand">MERN Lab</span>
      </nav>

      <div className="container mt-4">
        <div className="row g-3">
          {courses.map((c) => (
            <div key={c.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{c.title}</h5>
                  <p className="card-text">{c.text}</p>
                  <button className="btn btn-primary">Learn more</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form className="mt-4 p-3 border rounded">
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" />
          </div>
          <button type="submit" className="btn btn-success w-100">Subscribe</button>
        </form>
      </div>
    </>
  );
}
