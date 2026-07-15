import "./UserProfile.css";
import profile from "../assets/profile.png";

function UserProfile() {
  return (
    <div className="profile-card">

      <div className="profile-image-wrap">
        <img
          src={profile}
          alt="Profile"
          className="profile-image"
        />
      </div>

      <h2>Reeba Manzoor</h2>

      <p className="role">Frontend Development Intern</p>

      <div className="profile-details">

        <div className="detail">
          <strong>Email</strong>
          <span>reeba9867@gmail.com</span>
        </div>

        <div className="detail">
          <strong>Phone</strong>
          <span>123456789</span>
        </div>

        <div className="detail">
          <strong>Location</strong>
          <span>Hyderabad, Pakistan</span>
        </div>

      </div>

      <button className="edit-btn">
        Edit Profile
      </button>

    </div>
  );
}

export default UserProfile;