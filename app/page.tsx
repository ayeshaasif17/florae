import Hero from "@/components/Hero";
import AuthUser from "@/components/auth/auth-user";

export default function Home() {
  return (
    <>
      {/* FLORÉA Hero */}
      <Hero />

      {/* Temporary authentication test */}
      <section className="flex justify-center bg-[#eee5ec] px-6 py-8">
        <AuthUser />
      </section>

      {/* Temporary section for testing the scroll experience */}
      <section
        id="discover"
        className="
          flex
          min-h-[60vh]
          items-center
          justify-center
          bg-[#0e1433]
          px-6
          py-24
        "
      >
        <div className="text-center">
          <p className="florae-eyebrow mb-5">
            Coming Next
          </p>

          <h2
            className="
              text-4xl
              font-medium
              tracking-[-0.04em]
              text-white
              sm:text-5xl
            "
          >
            The botanical world
            <br />
            <span className="florae-gradient-text italic">
              awaits.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-white/45">
            Our interactive flower explorer will be built here
            in the next stages of FLORÉA.
          </p>
        </div>
      </section>
    </>
  );
}