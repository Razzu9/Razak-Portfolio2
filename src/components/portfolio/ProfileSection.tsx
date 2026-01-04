import { Card, CardContent } from '@/components/ui/card';

export default function ProfileSection() {
  return (
    <section
      id="about"
      className="py-16 xl:py-24 px-4 xl:px-8 bg-gradient-to-br from-coral-50 via-white to-peach-50"
    >
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* Title */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl xl:text-4xl font-bold text-foreground">
              About Me
            </h2>
            <div className="w-16 xl:w-20 h-1 bg-gradient-to-r from-coral-500 to-peach-500 mx-auto rounded-full" />
          </div>

          {/* Card */}
          <Card
            className="
              relative overflow-hidden 
              border border-coral-200 
              bg-gradient-to-br from-white to-peach-50 backdrop-blur
              hover:shadow-2xl
              hover:-translate-y-1
              transition-all duration-500
              animate-fade-up
            "
          >
            {/* Glow border */}
            <div className="absolute inset-0 bg-gradient-to-br from-coral-300/30 via-transparent to-peach-300/30 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />

            <CardContent className="relative p-6 xl:p-8 space-y-4 text-foreground/90">

              <p className="text-base xl:text-lg leading-relaxed">
                I am a{" "}
                <span className="font-semibold text-coral-600">self-motivated</span>{" "}
                and{" "}
                <span className="font-semibold text-coral-600">
                  enthusiastic Frontend Developer
                </span>{" "}
                with a strong foundation in building responsive and interactive web applications.
                I specialize in{" "}
                <span className="font-semibold">
                  HTML5, CSS3, JavaScript, and React.js
                </span>{" "}
                with expertise in modern frameworks like{" "}
                <span className="font-semibold">Tailwind CSS and Bootstrap</span>.
              </p>

              <p className="text-base xl:text-lg leading-relaxed">
                I am passionate about creating seamless user experiences and
                continuously learning new technologies to stay ahead in the
                ever-evolving web development landscape. My attention to detail
                and problem-solving skills enable me to deliver high-quality
                solutions that meet both user needs and business objectives.
              </p>

              <p className="text-base xl:text-lg leading-relaxed">
                I thrive in collaborative environments and enjoy working with
                cross-functional teams to bring innovative ideas to life.
                Whether it’s translating design mockups into pixel-perfect
                interfaces or optimizing application performance, I am committed
                to excellence in every project I undertake.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}