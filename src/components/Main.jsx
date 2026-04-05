import React from "react";

const philosophers = [
  {
    name: "Socrates",
    bio: "Focused on asking questions to gain truth. He never wrote anything down himself, but his method of questioning is still studied today.",
  },
  {
    name: "Plato",
    bio: "Student of Socrates and teacher of Aristotle. Wrote many dialogues exploring philosophy and politics.",
  },
  {
    name: "Aristotle",
    bio: "Student of Plato, contributed to logic, science, and ethics. Tutored Alexander the Great.",
  },
];

export const Main = () => {
  return (
    <main>
      <h2>Philosophy Overview</h2>
      {philosophers.map((p, index) => (
        <section key={index}>
          <h3>{p.name}</h3>
          <p>{p.bio}</p>
        </section>
      ))}
    </main>
  );
};

export const Hero = () => {
  return (
   <section className="hero">
      <h2>Some of my favourite lines from these philosophers</h2>
      <p>“The unexamined life is not worth living.” - Socrates</p>
      <p>“Reality is created by the mind; we can change our reality by changing our mind.” - Plato</p>
      <p>“We are what we repeatedly do. Excellence, then, is not an act, but a habit.” - Aristotle</p>
    </section>
  );
};