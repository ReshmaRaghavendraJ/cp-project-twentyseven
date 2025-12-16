import Navbarss from "./Navbarss";

export default function About() {
  return (
    <>
      <Navbarss />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 px-6 py-12">
        
        {/* About Section */}
        <div className="max-w-5xl mx-auto text-center backdrop-blur-xl bg-white/10 p-10 rounded-3xl border border-white/20 shadow-2xl mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            About <span className="text-purple-400">Our Platform</span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed">
            Our job portal is designed to connect job seekers and employers
            using smart matching technology. We focus on location, skills,
            and physical capability to ensure the right person gets the
            right opportunity at the right time.
          </p>
        </div>

        {/* Gallery Section */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Our Journey & Work
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            
            {[
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUwntnI7UXmhuC6xRfL7fO95ZaTftYtTGAKA&s",
              "https://studentedgecontent.azureedge.net/images/Other/open-graph_fb_jobs.jpg",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWTOonxvNvhBbUK3xXwFzKMhjgm8FnXKD9pQ&s",
              "https://apollo.olx.in/v1/files/rutlri8u3r5v-IN/image",
              "https://hips.hearstapps.com/clv.h-cdn.co/assets/17/22/2048x1365/gallery-1496342123-teaching-jobs-for-retirees.jpg",
              "https://ischoolconnect.com/blog/wp-content/uploads/2020/02/Part-time-jobs-for-college-students.jpg",
            ].map((img, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl border border-white/20 shadow-xl"
              >
                <img
                  src={img}
                  alt="Gallery"
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />
              </div>
            ))}

          </div>
        </div>

      </div>
    </>
  );
}
