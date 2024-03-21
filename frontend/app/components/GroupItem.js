export default function GroupItem(){
    return <div className="col-xl-4 col-sm-6 col-8">
    <div className="single-box p-5">
      <div className="abs-avatar-item">
        <img
          className="avatar-img max-un"
          src="assets/images/group-avatar-1.png"
          alt="avatar"
        />
      </div>
      <a href="group-details.html">
        <h6 className="m-0 mb-2 mt-3">Travel Moon</h6>
      </a>
      <p className="smtxt public-group">created by Kassa Diallo</p>
      <div className="d-center btn-border pt-5 gap-2 mt-4">
        <button className="cmn-btn fourth">Accept</button>
        <button className="cmn-btn alt third">Refuse</button>
      </div>
    </div>
  </div>
}