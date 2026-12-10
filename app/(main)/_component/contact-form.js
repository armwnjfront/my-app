export default function ContactForm() {
  return (
    <form className="w-full max-w-md mx-auto flex flex-col gap-4  shadow-2xl rounded-2xl p-6 border border-gray-100">
      <input
        name="full-name"
        className="input"
        type="text"
        placeholder="Full name"
      />
      <textarea
        name=" massage "
        placeholder="Massage"
        className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      ></textarea>
      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
      >
        Send Message
      </button>
    </form>
  );
}
