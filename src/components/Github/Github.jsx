export default function Github() {
  const openGithub = () => {
    window.open("https://github.com/ehtisham-codes");
  };

  return (
    <div className="text-center py-16 m-4 bg-gray-500 text-white p-4 text-3xl">
      <button
        onClick={openGithub}
        className="bg-black px-6 py-3 rounded hover:bg-gray-800"
      >
        Visit My GitHub
      </button>
    </div>
  );
}
