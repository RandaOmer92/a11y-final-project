export default function EventCard({ src, alt, title }) {
  
    return (
        <div className="event">
        <img src={src} alt={alt} />
        <p>{title}</p>
        <a href="#">Learn more</a>
        </div>
    );
}