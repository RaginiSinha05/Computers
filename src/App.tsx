/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutFees from "./components/AboutFees";
import Courses from "./components/Courses";
import Certificates from "./components/Certificates";
import Gallery from "./components/Gallery";
import Features from "./components/Features";
import Mentorship from "./components/Mentorship";
import Feedback from "./components/Feedback";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900 font-sans antialiased scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <AboutFees />
        <Courses />
        <Certificates />
        <Gallery />
        <Features />
        <Mentorship />
        <Feedback />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
