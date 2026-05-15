import React from "react";
import Particles from "react-tsparticles";

// function Particle() {
//   return (
//     <Particles
//       id="tsparticles"
//       params={{
//         particles: {
//           number: {
//             value: 160,
//             density: {
//               enable: true,
//               value_area: 1500,
//             },
//           },
//           line_linked: {
//             enable: false,
//             opacity: 0.03,
//           },
//           move: {
//             direction: "right",
//             speed: 0.05,
//           },
//           size: {
//             value: 1,
//           },
//           opacity: {
//             anim: {
//               enable: true,
//               speed: 1,
//               opacity_min: 0.05,
//             },
//           },
//         },
//         interactivity: {
//           events: {
//             onclick: {
//               enable: true,
//               mode: "push",
//             },
//           },
//           modes: {
//             push: {
//               particles_nb: 1,
//             },
//           },
//         },
//         retina_detect: true,
//       }}
//     />
//   );
// }

const Particle = () => {
  // const particlesInit = async (main) => {
  //   // Loads full tsparticles package
  //   await loadFull(main);
  // };

  return (
    <Particles
      id="tsparticles"
      // init={particlesInit}
      options={{
        background: {
          color: "transparent", // keep your gradient visible
        },

        fpsLimit: 60,

        particles: {
          number: {
            value: 80,
            density: {
              enable: true,
              area: 800,
            },
          },

          color: {
            value: ["#A66CFF", "#C77DFF", "#9D4EDD"],
          },

          shape: {
            type: "circle",
          },

          opacity: {
            value: { min: 0.1, max: 0.5 },
            animation: {
              enable: true,
              speed: 0.5,
              sync: false,
            },
          },

          size: {
            value: { min: 1, max: 3 },
          },

          move: {
            enable: true,
            speed: 0.8,
            direction: "none",
            outModes: "out",
            random: true,
            straight: false,
          },

          links: {
            enable: true,
            distance: 150,
            color: "#c770f0",
            opacity: 0.2,
            width: 1,
          },
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
            onClick: {
              enable: true,
              mode: "push",
            },
          },

          modes: {
            grab: {
              distance: 200,
              links: {
                opacity: 0.5,
              },
            },
            push: {
              quantity: 4,
            },
          },
        },

        detectRetina: true,
      }}
    />
  );
};

export default Particle;
