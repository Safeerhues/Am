'use client'
import Image from "next/image";
import React from "react";
import courseData from "@/data/music_courses.json";
import Footer from '@/components/Footer';

function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Main content */}
      <div className="flex-1 py-12 pt-36 pb-24"> {/* Added pb-24 for spacing before footer */}
        <h1 className="text-lg md:text-7xl text-center font-sans font-bold mb-8 text-white">
          All courses ({courseData.courses.length})
        </h1>  

        <div className="flex flex-wrap justify-center">
          {courseData.courses.map((course) => (
            <div 
              key={course.title} 
              className="w-full sm:w-[30rem] bg-gray-50 dark:bg-black border border-black/[0.1] dark:border-white/[0.2] rounded-xl p-6 m-4"
            >
              <h2 className="text-xl font-bold text-neutral-600 dark:text-white">
                {course.title}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-300 mt-2 max-w-sm">
                {course.description}
              </p>
              <div className="mt-4 w-full h-48 sm:h-60">
                <Image
                  src={course.image}
                  height={1000}
                  width={1000}
                  className="w-full h-full object-cover rounded-xl"
                  alt={course.title}
                />
              </div>
              <div className="flex justify-between items-center mt-10">
                <button className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white">
                  Try now →
                </button>
                <button className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold">
                  Sign up
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Page;
