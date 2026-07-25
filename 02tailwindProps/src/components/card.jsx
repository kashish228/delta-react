// TulipCard.jsx
function TulipCard() {
  return (
    <div className="md:max-w-sm w-full p-6 rounded-xl shadow-xl bg-black border border-gray-800 text-white m-4">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src="https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=400&auto=format&fit=crop"
          alt="Beautiful Tulip"
          className="w-full h-64 object-cover rounded-lg"
        />
      </div>
      <h2 className="text-xl font-bold mb-2 text-pink-400">Beautiful Tulip</h2>
      <p className="text-gray-400 text-sm">
        Tulips are spring-blooming perennials that grow from bulbs. They are known for their bright and beautiful colors!
      </p>
    </div>
  )
}

export default TulipCard;