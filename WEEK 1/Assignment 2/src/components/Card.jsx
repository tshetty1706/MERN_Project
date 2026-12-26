const Card = ({ name, course, description }) => (
  <article className="student-card">
    <h3>{name}</h3>
    <p className="student-course">{course}</p>
    <p>{description}</p>
  </article>
);

export default Card;
