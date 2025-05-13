import React from 'react';

const Advantege = () => {
     const advantages = [
    {
      title: "Diverse App Categories",
      description: "From productivity tools to immersive games — everything in one place, neatly categorized.",
      icon: "📱",
    },
    {
      title: "Trusted Reviews & Ratings",
      description: "Real user feedback with star ratings helps you choose the best apps confidently.",
      icon: "⭐",
    },
    {
      title: "Secure & Easy Installation",
      description: "One-click install and uninstall with secure user authentication built-in.",
      icon: "🔒",
    },
    {
      title: "Personalized Experience",
      description: "Smart recommendations, favorites list, and profile customization tailored to your taste.",
      icon: "🎯",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-white to-purple-50 py-12 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-purple-700">
          Advantage of  <span className="text-black">App Planet?</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Discover what sets us apart — we blend simplicity, security, and personalization to give you the ultimate app store experience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-lg p-6 rounded-xl border hover:shadow-xl transition duration-300"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantege;