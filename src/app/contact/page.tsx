export default function ContactPage() {
  return (
    <main className="p-4">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p>If you have any questions or suggestions, feel free to reach out.</p>
      <form className="mt-4 max-w-md">
        <label className="block mb-2">
          Name
          <input type="text" className="border p-2 w-full" placeholder="Your name" />
        </label>
        <label className="block mb-2">
          Email
          <input type="email" className="border p-2 w-full" placeholder="you@example.com" />
        </label>
        <label className="block mb-2">
          Message
          <textarea className="border p-2 w-full" rows={4} placeholder="Your message"></textarea>
        </label>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 mt-2">Submit</button>
      </form>
    </main>
  );
}
