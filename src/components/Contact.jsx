import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
  }
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#0d0a1a]">
      <div className="card w-full max-w-lg bg-base-100 shadow-xl p-8">
        
        <h2 className="text-3xl font-bold text-center mb-6">Contact</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Nom */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Nom</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Ton nom"
              className="input input-bordered w-full"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="ton@email.com"
              className="input input-bordered w-full"
              onChange={handleChange}
              required
            />
          </div>

          {/* Message */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Message</span>
            </label>
            <textarea
              name="message"
              placeholder="Ton message..."
              className="textarea textarea-bordered h-32"
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-outline btn-primary">Primary</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
