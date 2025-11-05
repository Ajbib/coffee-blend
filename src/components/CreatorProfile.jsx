import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaCoffee, FaHeart, FaArrowLeft } from 'react-icons/fa';

const CreatorProfile = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
          <div className="md:flex">
            {/* Profile Image Section */}
            <div className="md:w-2/5 bg-gradient-to-br from-amber-500 to-amber-700 p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 rounded-full border-4 border-white shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105">
                  <img 
                    src="./public/creator.jpg" 
                    alt="Creator" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-3xl font-bold text-white font-serif">Ajbib</h2>
                <p className="text-amber-100 text-lg mt-2">Full Stack Developer</p>
                <div className="mt-4 flex justify-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-amber-200 text-sm">Available for projects</span>
                </div>
              </div>
            </div>

            {/* Profile Details Section */}
            <div className="md:w-3/5 p-8">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-amber-900 font-serif mb-4">About Me</h3>
                <p className="text-gray-700 leading-relaxed">
                  Passionate full-stack developer with a love for creating beautiful, functional web applications. 
                  When I'm not coding, you'll find me exploring new coffee shops or perfecting my pour-over technique.
                  This Coffee Blend project combines my two great loves: technology and great coffee!
                </p>
              </div>

              {/* Skills */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-amber-900 font-serif mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'React Icons', 'Git'].map((skill) => (
                    <span 
                      key={skill}
                      className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold transform transition-transform duration-200 hover:scale-105 hover:bg-amber-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact Links */}
              <div>
                <h3 className="text-2xl font-bold text-amber-900 font-serif mb-4">Let's Connect</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: FaGithub, href: "https://github.com/Ajbib", bg: "bg-gray-800 hover:bg-gray-900", label: "GitHub" },
                    { icon: FaLinkedin, href: "https://www.linkedin.com/in/md-ajbib-hosen-125152213/", bg: "bg-blue-600 hover:bg-blue-700", label: "LinkedIn" },
                    { icon: FaTwitter, href: "https://x.com/AjbibHosen", bg: "bg-sky-500 hover:bg-sky-600", label: "Twitter" },
                    { icon: FaEnvelope, href: "mdajbibhosen@gmail.com", bg: "bg-amber-600 hover:bg-amber-700", label: "Email" }
                  ].map((social) => (
                    <a 
                      key={social.label}
                      href={social.href} 
                      className={`${social.bg} text-white p-3 rounded-full transition-all duration-200 transform hover:scale-110 hover:shadow-lg`}
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Fun Fact */}
              <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200 transform transition-all duration-200 hover:shadow-md">
                <div className="flex items-center text-amber-700">
                  <FaCoffee className="mr-3 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Fun Fact: </span>
                    <span>I drink exactly 3 cups of coffee while building this project! ☕</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Info Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mt-8 transform transition-all duration-300 hover:shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h3 className="text-2xl font-bold text-amber-900 font-serif">Coffee Blend Project</h3>
              <p className="text-gray-600 mt-2">Built with passion and lots of coffee</p>
            </div>
            <div className="flex items-center text-amber-600 space-x-2">
              <FaHeart className="animate-pulse" />
              <span className="font-semibold">Made with Love</span>
            </div>
          </div>
          
          {/* Project Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-amber-100">
            {[
              { number: "5+", label: "Pages" },
              { number: "15+", label: "Components" },
              { number: "100%", label: "Responsive" },
              { number: "☕", label: "Cups of Coffee" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-amber-700">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorProfile;