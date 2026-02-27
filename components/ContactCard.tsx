export default function ContactCard() {
  return (
    <div className="card">
      <div>
        <h2>Get into the Conversation</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Company Name</label>
            <input type="text" placeholder="Netefie" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" defaultValue="+91" />
          </div>

          <div className="form-group full-width">
            <label>Message</label>
            <textarea rows={2} placeholder="Write your message.." />
          </div>
        </div>
      </div>

      <button className="button">Send Message</button>
    </div>
  )
}