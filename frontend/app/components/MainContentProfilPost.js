import Image from "next/image";
<<<<<<< HEAD
import { useState } from 'react';

export default function MainContentProfilPost({ posts, user }) {
    const [showForm, setShowForm] = useState(false);
=======
import { useState } from "react";
import defaultImage from "../assets/images/profile.png"
export default function MainContentProfilPost({
  posts,
  user,
  followers,
  followees,
}) {
  const [showForm, setShowForm] = useState(false);
>>>>>>> sdakodo

  const handleButtonClick = () => {
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  const handleValidate = () => {
    setShowForm(false);
  };

  return (
    <>
      <main className="main-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="banner-area pages-create mb-5">
                <div className="single-box p-5">
                  <div className="avatar-area">
                    <img
                      className="avatar-img w-100"
                      src="assets/images/profile-cover-img.png"
                      alt="image"
                    />
                  </div>
                  <div className="top-area py-4 d-center flex-wrap gap-3 justify-content-between align-items-start">
                    <div className="d-flex gap-3 align-items-center">
                      <div className="avatar-item p">
                        <img
                          className="avatar-img max-un"
<<<<<<< HEAD
                          src={user.avatar}
                          alt="avatar"
                          style={{ borderRadius: "10px" }}
=======

                         src={user.avatar ? user.avatar :   "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAADACAMAAAB/Pny7AAAAZlBMVEX///8AAAD39/f6+vrr6+vT09Py8vLm5uZVVVXh4eFBQUFHR0egoKDCwsKZmZkzMzO4uLja2tpQUFCJiYkjIyMZGRnNzc17e3umpqZycnJsbGwQEBCQkJCurq5eXl5nZ2csLCw6OjrXTFXYAAAMAUlEQVR4nM1dabeiMAxl2BQFAVFcUfj/f3Key6MpFOhtg777Yc6ZcYCGptkTHMcaXrb+Z41tZr8Qa0LC8mBPyQuHMvwmKW5UrbhIeWCdRd6XSAnLTcpJygOruHS/QIqbFPuJle2a5e1+KH5wvV5//jyc7stmN3FRfU0+TY6XFGOr2i2LTZUlZZ4vQtd1vQdcN/SjvEyyLC5uY1taF8lHaSkPw6tZFlUSROHI6/XCKEiqYjl4i7QIPkbKYpCU9JpEi1DvEIeLaHh7m8KfmYg3NgMraOJIk44WXpjHjfJml3ozz+olBGpK6tj4VfrxwEbnnOtWILwpHrpPrwu720ZFqhKNhzm1jpspOCxdslgimUrC7eYT05HCclkfSq7blweFjVdY7vkAvGzbe9T2yipDg01fXN+SGXgtvPZYbB2zq4P82HtjzYad1fJz9yH74yyaLT/2RMEp4n1E32UpgplEjRcUPRZgtW96LLac07h1y+7RqY98d+9JsePMhq177DzwUjDd2e8qyts84lLCovvQO4sbGnT2vNHccrdaNev7YZNFPmqyPXFs5OeeGV5h2Tn6S13RshAX3uJggTNm1Nmcu7Wtlsi0pIX2S/YlYb6NE1zAXmUL52ZpbCTyXiNmmLvpHrUjLAIzmcXXVtR0aDlDG53866IpMvAYd3T1ykLhlNI2X0DvL1BY9btzhe2OL2vQxnhvAikotkdtpO4BfpMDegzu5iLtjaENFUhn/1Kh1/sDsc5dAy3IqyRq1kbULOTDh++vf1IT8w/VgPLhWxr45x29j2oszw2GafnBBtGjkcWbeMCVeKQG9VUY9SzfLrYlQE5U00sP4OH1JCWxgmjxokx59HubA/BLJMkiaFsdRzp02JnLj7qZgTugNXIqjfaQQAwaSgty9v3jcNS1hzrWf8WSjYgI6JA64pDWTUZPfR+AHk7ohi/1hQC1IdIMYNACTtjctbfdy+jNT7qXUTfvAoR8/TtKyg9W+vwfU/tIU4dLUv2gT0vQj6vpYK9vWlB5f9HzKKhM3+rT0rGwAehHK6hwqXUuoNoyBWipu2ucg5qGXKUR46CL0tzK52VWuVptTouI/ksnZYeUs9Dn5tzsvLTQFv8Vueg2JZ+p96B/+ENQvfSw0+YBcgqmJG1JNBNga3fdfRw33Uf5RAiM21khoXuvr/lLa1oAlk6ItinGGC0hTAbYTRyFGqmugUIN+svIC6cxUSCAmDHQoiVpX6CxhfvwKsmqECt7qoJEDytt2zEj/DO4NQvCjVd9Wqr+wkxw0X/kVVzVDEkpYmBuAd/SUsW00BZoklYbEBw+eUuxPi05V51Woy8+Y8FoezV3ks2b1K30xlOVWtrQ5zNqpygNu1D8DvnYtspf4KQfdSHK5qJSIUR863Ov47hakRgtLIGDOr41HhGwSDQmYCidfaMGGILUI+36W0MELLIxlra/DEDs0K3pCzTygqEUF9/5h5Qbde7X3d+S3fBvo7A3mAUKJO4qdM2uK9NJYAWLK18VizLFCQnw5+K6c+cXwWVbLCzNScwNeY+u2Jq1fDCISgXThpPh/rmIIWkb2WBxRQxz0HL7BDGQ6PGb9sITlc4k5nUEqyk4iblDxHjCMF7RQI0QSXs0ZchKDJafI+lsEtog2ccDmjHkJAYsjyEZYCIHiRaHK2E5iYFEs0OtFuI+iH/E0+zfJIYUKrQmDdmu0djN7MSgPB4W/UsDwWV4+SArMeirFPKsLZQQ2seg/IGTGJgvSKLzfWhILRWaYXd4zRnI0HyAxLjfMUsS+jNo8/gqMeTp99ehEeZnatCi8DUX4ImszSZdXnadODJLg5pOuYLKkhi4MDUSOYGnRePF7d/PU9cqwOpp4lW2wkJ+Hpqw9cuAAKnAkSfS/ITVkT0/RKHf8klqUgGZWSRmGYgRKdj9QwIs2nutTdrGzDPmLMQshEXzOPDi/ANJf4GSsbsZCTX9QjjPD76yO/8e586YEHOXrhbn32SXY76A5o8BYtD1I1TDiYZlgYzsLyKT0p8RLMGqZ4eG0FPP8do76efif9FrRrHGHg1BOJFQDR7JZNQoLR5TAlCiBi7TFaohJDFboOrnhZBRxbSAD65YREQtM/Q2uWoxtsAi3Y4smwWrAHVyL8zAZT9AVyFcmowYN7CUj1Vr+TgxgoANqRKCnZlZiIHZTPBHQXYJVjM8ZSYdwMwuVnEiZY9wf1qkWowtYP4QJVU3UpEEu5khoytjvgrxSlekigd2AFzOMNMbQCn5G6KwJHWE14u3qHIUzXWAh1QEMTtHxCPwmNmCqwZIrAe3m4U9tnfEjQyar9nl2RVfhNtefLEjJgL6S3SwM+iOE8T8I8SYtHUzb41J2z8lRpwZE2JGOv4MgCVo3xBn5kKkmdFIH84QwM5ogI2QZnsbPfMEY3gWTs90iKkdESkymyHis4lnw05fagF0Is84Eiajxig47NDKs5uN1fwGkwxIDYeMCFf5RPwZuBP7DU+1NBym71JohwNx1Ay3mUnZwBGIX1BPUzhqJtHZFziimsbzhWgMwCI608JXrQ6DSZj5BSHBEhIvqo3v53QH+MBYmT+bxs1IRNN8kpRyuh4C87ElUkRT2GkGvkSL0k7Z4GnmFlKsWVBmkAVo4Vll0LF5AzKkLIBdfqaFlWdjquEekPIztMjB4p42sVq0MkuCyBA99kKoPKOc5i9c4yHUvRprCHJOUyiJldXsPeMOB6u5rCTb/Nhfvz1BSJeEArGZZ2M3+k2UIdQPYkSFhrl19oKR+WzmXrboVGhY1s4Q5I0BMZbD/jq1M9Q6sxxYaWA+b+3mMnermpxcFM/YjsTFg8+Wg0XFkdm/FK9dJaCEEA0I2KjLB8SRecsRUqN5sp3vGGESTXvgygBojebbvCPVs9bzigcGbauB5y866FfP0mFG1mNRkXT6znoypqKumRZuW74rDzBqUuthv6GqVF4YidMTQyZuD2yM/QjusmlvJiRJovpHI/THTQ4DnFKmgLJLI1Q2opgAEc1jMyO0QNt+yPEQFs3FSostVIsexNZSAJDOJhrcIYWWwByQPkCfBi5gkECMSqnnzBMbllrwmYsWbFtpAl+UMEjdgDTLYsHJeFTDhtFIn6ZshkVCla6Mwz4eXhVcm9Piiqd1OmipY2UsAkySaOYxYWI4dU280rTrXMA3CgIYh4TE03Y99UviXmZbY5p4hjtDXyBGYH93s7Efp7Ew/3LbOjMRA+TlK1xKMj4Ctpqiyqpa+17BNic5MaqqX5KWwLbGLTfWhee3DTJX15mabkJTk8A0SCeIVZ+NwbE6xED4PJuYOyNtjZ5b45XX25qtqOGyvl8192dyIpDki2hENhbVfZ0yds896UlX50xDulGNNvDeSSB/YopWmJzqPTMhLUH7+jDxqaZoXJQ94RNzZDDQ6Pl2kksXp8z3hniOhOeGW8uIn6gIAXuhn1esJVlTOFe56qMi9Jtew2Yx/fyFPALC8/Myvs/EWGO43I9l5EsELQhnnEcOGC3qES56mCfVeY4aZk3UpyrJ21NEfLLxPBUJOv3+Ry+oCvYiWRzLa/X+SBRNbI/33NP01yNA7/8JSl7YFpUv17dNTS6UZs+6mxtj57I9dreNR3hnP1WjQnXrZfmFEz8OaUn3SXOhnKORbBakGn7XDN0K80ArA8vZEzsj9Lz76E8d+iHo5kPm6fJjhnb69aMGmBn0I7s+c/MFP5B5sgHr99j5gU0umqVrkQ0XsF5hnu5YJqCltt4f1p14uY15MdzcMJiOZfY1mQ9gzLkcRv4nBbRRK5fDOoqZDcgk+Q41f07dmH7n8IGScbI0B+wKlbpfoP0ubIuuDL8qNQuW1t8j/zvUIMPph7D4I/oGnLI7gPBP2AImel+J4ushJ7Zvnf8g/rKI1v0kuR6Sr4qBrW1lWgf5F+MCBwYxJsOPv5TUqGPbgmEFvO+w2jKxLuVUYvEFGQ1+khwBV7u8Luw6uCbxUTlgV8Opgbz+kAbdp+xCTIH4Iy7bilVPDiMqZidnXVg3CmijxL9pjKC5WnsuCNzkOptgq9HaMwZyys0s5Ozi4NOkPMnJj+zMlh7zb5DygOcnrAGPbeJ/i5QXooIpBbq/WvvF/wFWlLGd9F2YFQAAAABJRU5ErkJggg=="}

                          alt="avatar"
                          style={{ borderRadius: "50px" }}
>>>>>>> sdakodo
                          width={50}
                          height={50}
                        />
                      </div>
                      <div className="text-area text-start">
                        <h4 className="m-0 mb-2">
                          {user.firstname} {user.lastname}
                        </h4>
                        <div className="friends-list d-flex flex-wrap gap-2 align-items-center text-center">
<<<<<<< HEAD
                          <span className="mdtxt d-center">0 Followers</span>
                          <span className="mdtxt d-center following">
                            0 Following
=======
                          <span className="mdtxt d-center">{followers.length} Followers</span>
                          <span className="mdtxt d-center following">
                            {followees.length} Following
>>>>>>> sdakodo
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="btn-item d-center gap-3">
                      <a href="#" className="cmn-btn d-center gap-1">
                        <i className="material-symbols-outlined mat-icon fs-2">
                          {" "}
                          edit_note{" "}
                        </i>
                        Edit Profile
                      </a>
                      <div className="btn-group cus-dropdown dropend">
                        <button
                          type="button"
                          className="dropdown-btn d-center px-2"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <i className="material-symbols-outlined fs-xxl m-0">
                            {" "}
                            more_horiz{" "}
                          </i>
                        </button>
                        <ul className="dropdown-menu p-4 pt-2">
                          <li>
                            <a
                              className="droplist d-flex align-items-center gap-2"
                              href="#"
                            >
                              <i className="material-symbols-outlined mat-icon">
                                {" "}
                                person_remove{" "}
                              </i>
                              <span>Unfollow</span>
                            </a>
                          </li>
                          <li>
                            <a
                              className="droplist d-flex align-items-center gap-2"
                              href="#"
                            >
                              <i className="material-symbols-outlined mat-icon">
                                {" "}
                                hide_source{" "}
                              </i>
                              <span>Hide</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row sidebar-toggler">
            <div className="col-xxl-3 col-xl-3 col-lg-4 col-6 cus-z2">
              <div className="d-inline-block d-lg-none">
                <button className="button profile-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                  <i className="material-symbols-outlined mat-icon"> tune </i>
                  <span>My profile</span>
                </button>
              </div>
              <div className="profile-sidebar cus-scrollbar max-width p-5">
                <div className="d-block d-lg-none position-absolute end-0 top-0">
                  <button className="button profile-close">
                    <i className="material-symbols-outlined mat-icon fs-xl">
                      {" "}
                      close{" "}
                    </i>
                  </button>
                </div>
                <div className="sidebar-area">
                  <div className="mb-3">
                    <h6 className="d-inline-flex">About</h6>
                  </div>
                  <p className="mdtxt descript">{user.bio} </p>
                  <a
<<<<<<< HEAD
        href="#"
        className="cmn-btn w-100 mt-5 alt third d-center gap-1"
        onClick={handleButtonClick}
      >
        <i className="material-symbols-outlined mat-icon fs-2">edit_note</i>
        Change profile status
      </a>

      {showForm && (
        <div className="overlay">
          <div className="form-container">
            <select>
              <option value="option1">public</option>
              <option value="option2">private</option>
            </select>

            <div className="button-container">
              <button onClick={handleValidate}>Validate</button>
              <button onClick={handleCancel}>Cancel</button>
            </div>
          </div>
        </div>
      )}

=======
                    href="#"
                    className="cmn-btn w-100 mt-5 alt third d-center gap-1"
                    onClick={handleButtonClick}
                  >
                    <i className="material-symbols-outlined mat-icon fs-2">
                      edit_note
                    </i>
                    Change profile status
                  </a>

                  {showForm && (
                    <div className="overlay">
                      <div className="form-container">
                        <select>
                          <option value="option1">public</option>
                          <option value="option2">private</option>
                        </select>

                        <div className="button-container">
                          <button onClick={handleValidate}>Validate</button>
                          <button onClick={handleCancel}>Cancel</button>
                        </div>
                      </div>
                    </div>
                  )}
>>>>>>> sdakodo
                </div>
                <div className="sidebar-area mt-5">
                  <div className="mb-2">
                    <h6 className="d-inline-flex">Info</h6>
                  </div>
                  <ul className="d-grid gap-2 mt-4">
                    <li className="d-flex align-items-center gap-2">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        account_circle{" "}
                      </i>
                      <span className="mdtxt">
                        {user.firstname} {user.lastname}
                      </span>
                    </li>
                    {user.nickname && (
                      <li className="d-flex align-items-center gap-2">
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          badge{" "}
                        </i>
                        <span className="mdtxt">{user.nickname}</span>
                      </li>
                    )}

                    <li className="d-flex align-items-center gap-2">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        email{" "}
                      </i>
                      <span className="mdtxt">{user.email}</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        cake{" "}
                      </i>
                      <span className="mdtxt">
                        {user.dob && user.dob.slice(0, 10)}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-5 col-lg-8 mt-0 mt-lg-10 mt-xl-0 d-flex flex-column gap-7 cus-z">
              <div
                className="post-item d-flex flex-column gap-5 gap-md-7"
                id="news-feed"
              >
                {posts.map((post, index) => (
                  <div className="post-item d-flex flex-column gap-5 gap-md-7">
                    <div className="post-single-box p-3 p-sm-5">
                      <div className="top-area pb-5">
                        <div className="profile-area d-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar position-relative">
                              <Image
<<<<<<< HEAD
                                src={user.avatar}
=======
                              
                         src={user.avatar ? user.avatar :   "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAADACAMAAAB/Pny7AAAAZlBMVEX///8AAAD39/f6+vrr6+vT09Py8vLm5uZVVVXh4eFBQUFHR0egoKDCwsKZmZkzMzO4uLja2tpQUFCJiYkjIyMZGRnNzc17e3umpqZycnJsbGwQEBCQkJCurq5eXl5nZ2csLCw6OjrXTFXYAAAMAUlEQVR4nM1dabeiMAxl2BQFAVFcUfj/f3Key6MpFOhtg777Yc6ZcYCGptkTHMcaXrb+Z41tZr8Qa0LC8mBPyQuHMvwmKW5UrbhIeWCdRd6XSAnLTcpJygOruHS/QIqbFPuJle2a5e1+KH5wvV5//jyc7stmN3FRfU0+TY6XFGOr2i2LTZUlZZ4vQtd1vQdcN/SjvEyyLC5uY1taF8lHaSkPw6tZFlUSROHI6/XCKEiqYjl4i7QIPkbKYpCU9JpEi1DvEIeLaHh7m8KfmYg3NgMraOJIk44WXpjHjfJml3ozz+olBGpK6tj4VfrxwEbnnOtWILwpHrpPrwu720ZFqhKNhzm1jpspOCxdslgimUrC7eYT05HCclkfSq7blweFjVdY7vkAvGzbe9T2yipDg01fXN+SGXgtvPZYbB2zq4P82HtjzYad1fJz9yH74yyaLT/2RMEp4n1E32UpgplEjRcUPRZgtW96LLac07h1y+7RqY98d+9JsePMhq177DzwUjDd2e8qyts84lLCovvQO4sbGnT2vNHccrdaNev7YZNFPmqyPXFs5OeeGV5h2Tn6S13RshAX3uJggTNm1Nmcu7Wtlsi0pIX2S/YlYb6NE1zAXmUL52ZpbCTyXiNmmLvpHrUjLAIzmcXXVtR0aDlDG53866IpMvAYd3T1ykLhlNI2X0DvL1BY9btzhe2OL2vQxnhvAikotkdtpO4BfpMDegzu5iLtjaENFUhn/1Kh1/sDsc5dAy3IqyRq1kbULOTDh++vf1IT8w/VgPLhWxr45x29j2oszw2GafnBBtGjkcWbeMCVeKQG9VUY9SzfLrYlQE5U00sP4OH1JCWxgmjxokx59HubA/BLJMkiaFsdRzp02JnLj7qZgTugNXIqjfaQQAwaSgty9v3jcNS1hzrWf8WSjYgI6JA64pDWTUZPfR+AHk7ohi/1hQC1IdIMYNACTtjctbfdy+jNT7qXUTfvAoR8/TtKyg9W+vwfU/tIU4dLUv2gT0vQj6vpYK9vWlB5f9HzKKhM3+rT0rGwAehHK6hwqXUuoNoyBWipu2ucg5qGXKUR46CL0tzK52VWuVptTouI/ksnZYeUs9Dn5tzsvLTQFv8Vueg2JZ+p96B/+ENQvfSw0+YBcgqmJG1JNBNga3fdfRw33Uf5RAiM21khoXuvr/lLa1oAlk6ItinGGC0hTAbYTRyFGqmugUIN+svIC6cxUSCAmDHQoiVpX6CxhfvwKsmqECt7qoJEDytt2zEj/DO4NQvCjVd9Wqr+wkxw0X/kVVzVDEkpYmBuAd/SUsW00BZoklYbEBw+eUuxPi05V51Woy8+Y8FoezV3ks2b1K30xlOVWtrQ5zNqpygNu1D8DvnYtspf4KQfdSHK5qJSIUR863Ov47hakRgtLIGDOr41HhGwSDQmYCidfaMGGILUI+36W0MELLIxlra/DEDs0K3pCzTygqEUF9/5h5Qbde7X3d+S3fBvo7A3mAUKJO4qdM2uK9NJYAWLK18VizLFCQnw5+K6c+cXwWVbLCzNScwNeY+u2Jq1fDCISgXThpPh/rmIIWkb2WBxRQxz0HL7BDGQ6PGb9sITlc4k5nUEqyk4iblDxHjCMF7RQI0QSXs0ZchKDJafI+lsEtog2ccDmjHkJAYsjyEZYCIHiRaHK2E5iYFEs0OtFuI+iH/E0+zfJIYUKrQmDdmu0djN7MSgPB4W/UsDwWV4+SArMeirFPKsLZQQ2seg/IGTGJgvSKLzfWhILRWaYXd4zRnI0HyAxLjfMUsS+jNo8/gqMeTp99ehEeZnatCi8DUX4ImszSZdXnadODJLg5pOuYLKkhi4MDUSOYGnRePF7d/PU9cqwOpp4lW2wkJ+Hpqw9cuAAKnAkSfS/ITVkT0/RKHf8klqUgGZWSRmGYgRKdj9QwIs2nutTdrGzDPmLMQshEXzOPDi/ANJf4GSsbsZCTX9QjjPD76yO/8e586YEHOXrhbn32SXY76A5o8BYtD1I1TDiYZlgYzsLyKT0p8RLMGqZ4eG0FPP8do76efif9FrRrHGHg1BOJFQDR7JZNQoLR5TAlCiBi7TFaohJDFboOrnhZBRxbSAD65YREQtM/Q2uWoxtsAi3Y4smwWrAHVyL8zAZT9AVyFcmowYN7CUj1Vr+TgxgoANqRKCnZlZiIHZTPBHQXYJVjM8ZSYdwMwuVnEiZY9wf1qkWowtYP4QJVU3UpEEu5khoytjvgrxSlekigd2AFzOMNMbQCn5G6KwJHWE14u3qHIUzXWAh1QEMTtHxCPwmNmCqwZIrAe3m4U9tnfEjQyar9nl2RVfhNtefLEjJgL6S3SwM+iOE8T8I8SYtHUzb41J2z8lRpwZE2JGOv4MgCVo3xBn5kKkmdFIH84QwM5ogI2QZnsbPfMEY3gWTs90iKkdESkymyHis4lnw05fagF0Is84Eiajxig47NDKs5uN1fwGkwxIDYeMCFf5RPwZuBP7DU+1NBym71JohwNx1Ay3mUnZwBGIX1BPUzhqJtHZFziimsbzhWgMwCI608JXrQ6DSZj5BSHBEhIvqo3v53QH+MBYmT+bxs1IRNN8kpRyuh4C87ElUkRT2GkGvkSL0k7Z4GnmFlKsWVBmkAVo4Vll0LF5AzKkLIBdfqaFlWdjquEekPIztMjB4p42sVq0MkuCyBA99kKoPKOc5i9c4yHUvRprCHJOUyiJldXsPeMOB6u5rCTb/Nhfvz1BSJeEArGZZ2M3+k2UIdQPYkSFhrl19oKR+WzmXrboVGhY1s4Q5I0BMZbD/jq1M9Q6sxxYaWA+b+3mMnermpxcFM/YjsTFg8+Wg0XFkdm/FK9dJaCEEA0I2KjLB8SRecsRUqN5sp3vGGESTXvgygBojebbvCPVs9bzigcGbauB5y866FfP0mFG1mNRkXT6znoypqKumRZuW74rDzBqUuthv6GqVF4YidMTQyZuD2yM/QjusmlvJiRJovpHI/THTQ4DnFKmgLJLI1Q2opgAEc1jMyO0QNt+yPEQFs3FSostVIsexNZSAJDOJhrcIYWWwByQPkCfBi5gkECMSqnnzBMbllrwmYsWbFtpAl+UMEjdgDTLYsHJeFTDhtFIn6ZshkVCla6Mwz4eXhVcm9Piiqd1OmipY2UsAkySaOYxYWI4dU280rTrXMA3CgIYh4TE03Y99UviXmZbY5p4hjtDXyBGYH93s7Efp7Ew/3LbOjMRA+TlK1xKMj4Ctpqiyqpa+17BNic5MaqqX5KWwLbGLTfWhee3DTJX15mabkJTk8A0SCeIVZ+NwbE6xED4PJuYOyNtjZ5b45XX25qtqOGyvl8192dyIpDki2hENhbVfZ0yds896UlX50xDulGNNvDeSSB/YopWmJzqPTMhLUH7+jDxqaZoXJQ94RNzZDDQ6Pl2kksXp8z3hniOhOeGW8uIn6gIAXuhn1esJVlTOFe56qMi9Jtew2Yx/fyFPALC8/Myvs/EWGO43I9l5EsELQhnnEcOGC3qES56mCfVeY4aZk3UpyrJ21NEfLLxPBUJOv3+Ry+oCvYiWRzLa/X+SBRNbI/33NP01yNA7/8JSl7YFpUv17dNTS6UZs+6mxtj57I9dreNR3hnP1WjQnXrZfmFEz8OaUn3SXOhnKORbBakGn7XDN0K80ArA8vZEzsj9Lz76E8d+iHo5kPm6fJjhnb69aMGmBn0I7s+c/MFP5B5sgHr99j5gU0umqVrkQ0XsF5hnu5YJqCltt4f1p14uY15MdzcMJiOZfY1mQ9gzLkcRv4nBbRRK5fDOoqZDcgk+Q41f07dmH7n8IGScbI0B+wKlbpfoP0ubIuuDL8qNQuW1t8j/zvUIMPph7D4I/oGnLI7gPBP2AImel+J4ushJ7Zvnf8g/rKI1v0kuR6Sr4qBrW1lWgf5F+MCBwYxJsOPv5TUqGPbgmEFvO+w2jKxLuVUYvEFGQ1+khwBV7u8Luw6uCbxUTlgV8Opgbz+kAbdp+xCTIH4Iy7bilVPDiMqZidnXVg3CmijxL9pjKC5WnsuCNzkOptgq9HaMwZyys0s5Ozi4NOkPMnJj+zMlh7zb5DygOcnrAGPbeJ/i5QXooIpBbq/WvvF/wFWlLGd9F2YFQAAAABJRU5ErkJggg=="}

>>>>>>> sdakodo
                                className="max-un"
                                alt="icon"
                                width={50}
                                height={50}
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a href="/publicprofilepost">
                                  {post.author_name}
                                </a>
                              </h6>
                              <span className="mdtxt status">Active</span>
                            </div>
                          </div>
                          <div className="btn-group cus-dropdown">
                            <button
                              type="button"
                              className="dropdown-btn"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="material-symbols-outlined fs-xxl m-0">
                                {" "}
                                more_horiz{" "}
                              </i>
                            </button>
                            <ul className="dropdown-menu p-4 pt-2">
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    bookmark_add{" "}
                                  </i>
                                  <span>Saved Post</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    person_remove{" "}
                                  </i>
                                  <span>Unfollow</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    hide_source{" "}
                                  </i>
                                  <span>Hide Post</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    lock{" "}
                                  </i>
                                  <span>Block</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    flag{" "}
                                  </i>
                                  <span>Report Post</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="py-4">
                          <p className="description">{post.content}</p>
                        </div>
<<<<<<< HEAD
=======
                        {post.image && (
>>>>>>> sdakodo
                        <div className="post-img">
                          <Image
                            src={`${post.image}`}
                            width={700}
                            height={500}
                            alt="Picture of the author"
<<<<<<< HEAD
                            style={{ maxHeight: "500px", objectFit: "cover" }}
                          />
                        </div>
=======
                            style={{ maxHeight: "500px", objectFit: "cover", borderRadius: "50px"  }}
                            
                          />
                        </div>
                        )}
>>>>>>> sdakodo
                      </div>

                      <div className="like-comment-share py-5 d-center flex-wrap gap-3 gap-md-0 justify-content-between">
                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                          <i className="material-symbols-outlined mat-icon">
                            {" "}
                            favorite{" "}
                          </i>
                          12
                        </button>
                        <button className="d-center gap-1 gap-sm-2 mdtxt">
                          <i className="material-symbols-outlined mat-icon">
                            {" "}
                            chat{" "}
                          </i>
                          Comments
                        </button>
                      </div>

                      <form action="#">
                        <div className="d-flex mt-5 gap-3">
                          <div className="profile-box d-none d-xxl-block">
                            <a href="#">
                              <Image
<<<<<<< HEAD
                                src={user.avatar}
=======
                                
                         src={user.avatar ? user.avatar :   "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAADACAMAAAB/Pny7AAAAZlBMVEX///8AAAD39/f6+vrr6+vT09Py8vLm5uZVVVXh4eFBQUFHR0egoKDCwsKZmZkzMzO4uLja2tpQUFCJiYkjIyMZGRnNzc17e3umpqZycnJsbGwQEBCQkJCurq5eXl5nZ2csLCw6OjrXTFXYAAAMAUlEQVR4nM1dabeiMAxl2BQFAVFcUfj/f3Key6MpFOhtg777Yc6ZcYCGptkTHMcaXrb+Z41tZr8Qa0LC8mBPyQuHMvwmKW5UrbhIeWCdRd6XSAnLTcpJygOruHS/QIqbFPuJle2a5e1+KH5wvV5//jyc7stmN3FRfU0+TY6XFGOr2i2LTZUlZZ4vQtd1vQdcN/SjvEyyLC5uY1taF8lHaSkPw6tZFlUSROHI6/XCKEiqYjl4i7QIPkbKYpCU9JpEi1DvEIeLaHh7m8KfmYg3NgMraOJIk44WXpjHjfJml3ozz+olBGpK6tj4VfrxwEbnnOtWILwpHrpPrwu720ZFqhKNhzm1jpspOCxdslgimUrC7eYT05HCclkfSq7blweFjVdY7vkAvGzbe9T2yipDg01fXN+SGXgtvPZYbB2zq4P82HtjzYad1fJz9yH74yyaLT/2RMEp4n1E32UpgplEjRcUPRZgtW96LLac07h1y+7RqY98d+9JsePMhq177DzwUjDd2e8qyts84lLCovvQO4sbGnT2vNHccrdaNev7YZNFPmqyPXFs5OeeGV5h2Tn6S13RshAX3uJggTNm1Nmcu7Wtlsi0pIX2S/YlYb6NE1zAXmUL52ZpbCTyXiNmmLvpHrUjLAIzmcXXVtR0aDlDG53866IpMvAYd3T1ykLhlNI2X0DvL1BY9btzhe2OL2vQxnhvAikotkdtpO4BfpMDegzu5iLtjaENFUhn/1Kh1/sDsc5dAy3IqyRq1kbULOTDh++vf1IT8w/VgPLhWxr45x29j2oszw2GafnBBtGjkcWbeMCVeKQG9VUY9SzfLrYlQE5U00sP4OH1JCWxgmjxokx59HubA/BLJMkiaFsdRzp02JnLj7qZgTugNXIqjfaQQAwaSgty9v3jcNS1hzrWf8WSjYgI6JA64pDWTUZPfR+AHk7ohi/1hQC1IdIMYNACTtjctbfdy+jNT7qXUTfvAoR8/TtKyg9W+vwfU/tIU4dLUv2gT0vQj6vpYK9vWlB5f9HzKKhM3+rT0rGwAehHK6hwqXUuoNoyBWipu2ucg5qGXKUR46CL0tzK52VWuVptTouI/ksnZYeUs9Dn5tzsvLTQFv8Vueg2JZ+p96B/+ENQvfSw0+YBcgqmJG1JNBNga3fdfRw33Uf5RAiM21khoXuvr/lLa1oAlk6ItinGGC0hTAbYTRyFGqmugUIN+svIC6cxUSCAmDHQoiVpX6CxhfvwKsmqECt7qoJEDytt2zEj/DO4NQvCjVd9Wqr+wkxw0X/kVVzVDEkpYmBuAd/SUsW00BZoklYbEBw+eUuxPi05V51Woy8+Y8FoezV3ks2b1K30xlOVWtrQ5zNqpygNu1D8DvnYtspf4KQfdSHK5qJSIUR863Ov47hakRgtLIGDOr41HhGwSDQmYCidfaMGGILUI+36W0MELLIxlra/DEDs0K3pCzTygqEUF9/5h5Qbde7X3d+S3fBvo7A3mAUKJO4qdM2uK9NJYAWLK18VizLFCQnw5+K6c+cXwWVbLCzNScwNeY+u2Jq1fDCISgXThpPh/rmIIWkb2WBxRQxz0HL7BDGQ6PGb9sITlc4k5nUEqyk4iblDxHjCMF7RQI0QSXs0ZchKDJafI+lsEtog2ccDmjHkJAYsjyEZYCIHiRaHK2E5iYFEs0OtFuI+iH/E0+zfJIYUKrQmDdmu0djN7MSgPB4W/UsDwWV4+SArMeirFPKsLZQQ2seg/IGTGJgvSKLzfWhILRWaYXd4zRnI0HyAxLjfMUsS+jNo8/gqMeTp99ehEeZnatCi8DUX4ImszSZdXnadODJLg5pOuYLKkhi4MDUSOYGnRePF7d/PU9cqwOpp4lW2wkJ+Hpqw9cuAAKnAkSfS/ITVkT0/RKHf8klqUgGZWSRmGYgRKdj9QwIs2nutTdrGzDPmLMQshEXzOPDi/ANJf4GSsbsZCTX9QjjPD76yO/8e586YEHOXrhbn32SXY76A5o8BYtD1I1TDiYZlgYzsLyKT0p8RLMGqZ4eG0FPP8do76efif9FrRrHGHg1BOJFQDR7JZNQoLR5TAlCiBi7TFaohJDFboOrnhZBRxbSAD65YREQtM/Q2uWoxtsAi3Y4smwWrAHVyL8zAZT9AVyFcmowYN7CUj1Vr+TgxgoANqRKCnZlZiIHZTPBHQXYJVjM8ZSYdwMwuVnEiZY9wf1qkWowtYP4QJVU3UpEEu5khoytjvgrxSlekigd2AFzOMNMbQCn5G6KwJHWE14u3qHIUzXWAh1QEMTtHxCPwmNmCqwZIrAe3m4U9tnfEjQyar9nl2RVfhNtefLEjJgL6S3SwM+iOE8T8I8SYtHUzb41J2z8lRpwZE2JGOv4MgCVo3xBn5kKkmdFIH84QwM5ogI2QZnsbPfMEY3gWTs90iKkdESkymyHis4lnw05fagF0Is84Eiajxig47NDKs5uN1fwGkwxIDYeMCFf5RPwZuBP7DU+1NBym71JohwNx1Ay3mUnZwBGIX1BPUzhqJtHZFziimsbzhWgMwCI608JXrQ6DSZj5BSHBEhIvqo3v53QH+MBYmT+bxs1IRNN8kpRyuh4C87ElUkRT2GkGvkSL0k7Z4GnmFlKsWVBmkAVo4Vll0LF5AzKkLIBdfqaFlWdjquEekPIztMjB4p42sVq0MkuCyBA99kKoPKOc5i9c4yHUvRprCHJOUyiJldXsPeMOB6u5rCTb/Nhfvz1BSJeEArGZZ2M3+k2UIdQPYkSFhrl19oKR+WzmXrboVGhY1s4Q5I0BMZbD/jq1M9Q6sxxYaWA+b+3mMnermpxcFM/YjsTFg8+Wg0XFkdm/FK9dJaCEEA0I2KjLB8SRecsRUqN5sp3vGGESTXvgygBojebbvCPVs9bzigcGbauB5y866FfP0mFG1mNRkXT6znoypqKumRZuW74rDzBqUuthv6GqVF4YidMTQyZuD2yM/QjusmlvJiRJovpHI/THTQ4DnFKmgLJLI1Q2opgAEc1jMyO0QNt+yPEQFs3FSostVIsexNZSAJDOJhrcIYWWwByQPkCfBi5gkECMSqnnzBMbllrwmYsWbFtpAl+UMEjdgDTLYsHJeFTDhtFIn6ZshkVCla6Mwz4eXhVcm9Piiqd1OmipY2UsAkySaOYxYWI4dU280rTrXMA3CgIYh4TE03Y99UviXmZbY5p4hjtDXyBGYH93s7Efp7Ew/3LbOjMRA+TlK1xKMj4Ctpqiyqpa+17BNic5MaqqX5KWwLbGLTfWhee3DTJX15mabkJTk8A0SCeIVZ+NwbE6xED4PJuYOyNtjZ5b45XX25qtqOGyvl8192dyIpDki2hENhbVfZ0yds896UlX50xDulGNNvDeSSB/YopWmJzqPTMhLUH7+jDxqaZoXJQ94RNzZDDQ6Pl2kksXp8z3hniOhOeGW8uIn6gIAXuhn1esJVlTOFe56qMi9Jtew2Yx/fyFPALC8/Myvs/EWGO43I9l5EsELQhnnEcOGC3qES56mCfVeY4aZk3UpyrJ21NEfLLxPBUJOv3+Ry+oCvYiWRzLa/X+SBRNbI/33NP01yNA7/8JSl7YFpUv17dNTS6UZs+6mxtj57I9dreNR3hnP1WjQnXrZfmFEz8OaUn3SXOhnKORbBakGn7XDN0K80ArA8vZEzsj9Lz76E8d+iHo5kPm6fJjhnb69aMGmBn0I7s+c/MFP5B5sgHr99j5gU0umqVrkQ0XsF5hnu5YJqCltt4f1p14uY15MdzcMJiOZfY1mQ9gzLkcRv4nBbRRK5fDOoqZDcgk+Q41f07dmH7n8IGScbI0B+wKlbpfoP0ubIuuDL8qNQuW1t8j/zvUIMPph7D4I/oGnLI7gPBP2AImel+J4ushJ7Zvnf8g/rKI1v0kuR6Sr4qBrW1lWgf5F+MCBwYxJsOPv5TUqGPbgmEFvO+w2jKxLuVUYvEFGQ1+khwBV7u8Luw6uCbxUTlgV8Opgbz+kAbdp+xCTIH4Iy7bilVPDiMqZidnXVg3CmijxL9pjKC5WnsuCNzkOptgq9HaMwZyys0s5Ozi4NOkPMnJj+zMlh7zb5DygOcnrAGPbeJ/i5QXooIpBbq/WvvF/wFWlLGd9F2YFQAAAABJRU5ErkJggg=="}

>>>>>>> sdakodo
                                className="max-un"
                                alt="icon"
                                width={50}
                                height={50}
<<<<<<< HEAD
                                style={{ borderRadius: "10px" }}
=======
                                style={{ borderRadius: "50px" }}
>>>>>>> sdakodo
                              />
                            </a>
                          </div>
                          <div className="form-content input-area py-1 d-flex gap-2 align-items-center w-100">
                            <input placeholder="Write a comment.." />
                          </div>
                          <div className="btn-area d-flex">
                            <button className="cmn-btn px-2 px-sm-5 px-lg-6">
                              <i className="material-symbols-outlined mat-icon m-0 fs-xxl">
                                {" "}
                                near_me{" "}
                              </i>
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-xxl-3 col-xl-4 col-lg-4 col-6 mt-5 mt-xl-0">
              <div className="cus-overflow cus-scrollbar sidebar-head">
                <div className="d-flex justify-content-end">
                  <div className="d-block d-xl-none me-4">
                    <button className="button toggler-btn mb-4 mb-lg-0 d-flex align-items-center gap-2">
                      <span>My List</span>
                      <i className="material-symbols-outlined mat-icon">
                        {" "}
                        tune{" "}
                      </i>
                    </button>
                  </div>
                </div>
                <div className="cus-scrollbar side-wrapper">
                  <div className="sidebar-wrapper d-flex flex-column gap-6 max-width">
                    <div className="sidebar-area p-5">
                      <div className="mb-4">
                        <h6 className="d-inline-flex">Followers</h6>
                      </div>
                      <div className="d-flex flex-column gap-6">
<<<<<<< HEAD
                        <div className="profile-area d-center position-relative align-items-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-6.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Piter Maio
                                </a>
                              </h6>
                            </div>
                          </div>
                          <span className="mdtxt abs-area d-center position-absolute end-0">
                            5
                          </span>
                        </div>
                        <div className="profile-area d-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-7.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Floyd Miles
                                </a>
                              </h6>
                            </div>
                          </div>
                          <div className="btn-group cus-dropdown dropend">
                            <button
                              type="button"
                              className="dropdown-btn"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="material-symbols-outlined fs-xxl m-0">
                                {" "}
                                more_horiz{" "}
                              </i>
                            </button>
                            <ul className="dropdown-menu p-4 pt-2">
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    person_remove{" "}
                                  </i>
                                  <span>Unfollow</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    hide_source{" "}
                                  </i>
                                  <span>Hide Contact</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="profile-area d-center position-relative align-items-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-6.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Piter Maio
                                </a>
                              </h6>
                            </div>
                          </div>
                          <span className="mdtxt abs-area d-center position-absolute end-0">
                            5
                          </span>
                        </div>
                        <div className="profile-area d-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-7.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Floyd Miles
                                </a>
                              </h6>
                            </div>
                          </div>
                          <div className="btn-group cus-dropdown dropend">
                            <button
                              type="button"
                              className="dropdown-btn"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="material-symbols-outlined fs-xxl m-0">
                                {" "}
                                more_horiz{" "}
                              </i>
                            </button>
                            <ul className="dropdown-menu p-4 pt-2">
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    person_remove{" "}
                                  </i>
                                  <span>Unfollow</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    hide_source{" "}
                                  </i>
                                  <span>Hide Contact</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
=======
                        {followers.map((follower, index) => (
                          <div className="profile-area d-center position-relative align-items-center justify-content-between">
                            <div className="avatar-item d-flex gap-3 align-items-center">
                              <div className="avatar-item">
                                <img
                                  className="avatar-img max-un"
                                  src={follower.avatar}
                                  alt="avatar"
                                  width={50}
                                  height={50}
                                />
                              </div>
                              <div className="info-area">
                                <h6 className="m-0">
                                  <a
                                    href="public-profile-post.html"
                                    className="mdtxt"
                                  >
                                    {follower.name}
                                  </a>
                                </h6>
                              </div>
                            </div>
                          </div>
                        ))}
                        
>>>>>>> sdakodo
                      </div>
                    </div>
                    <div className="sidebar-area p-5">
                      <div className="mb-4">
                        <h6 className="d-inline-flex">Following</h6>
                      </div>
                      <div className="d-flex flex-column gap-6">
<<<<<<< HEAD
                        <div className="profile-area d-center position-relative align-items-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-6.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Piter Maio
                                </a>
                              </h6>
                            </div>
                          </div>
                          <span className="mdtxt abs-area d-center position-absolute end-0">
                            5
                          </span>
                        </div>
                        <div className="profile-area d-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-7.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Floyd Miles
                                </a>
                              </h6>
                            </div>
                          </div>
                          <div className="btn-group cus-dropdown dropend">
                            <button
                              type="button"
                              className="dropdown-btn"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="material-symbols-outlined fs-xxl m-0">
                                {" "}
                                more_horiz{" "}
                              </i>
                            </button>
                            <ul className="dropdown-menu p-4 pt-2">
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    person_remove{" "}
                                  </i>
                                  <span>Unfollow</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    hide_source{" "}
                                  </i>
                                  <span>Hide Contact</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="profile-area d-center position-relative align-items-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-6.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Piter Maio
                                </a>
                              </h6>
                            </div>
                          </div>
                          <span className="mdtxt abs-area d-center position-absolute end-0">
                            5
                          </span>
                        </div>
                        <div className="profile-area d-center justify-content-between">
                          <div className="avatar-item d-flex gap-3 align-items-center">
                            <div className="avatar-item">
                              <img
                                className="avatar-img max-un"
                                src="assets/images/avatar-7.png"
                                alt="avatar"
                              />
                            </div>
                            <div className="info-area">
                              <h6 className="m-0">
                                <a
                                  href="public-profile-post.html"
                                  className="mdtxt"
                                >
                                  Floyd Miles
                                </a>
                              </h6>
                            </div>
                          </div>
                          <div className="btn-group cus-dropdown dropend">
                            <button
                              type="button"
                              className="dropdown-btn"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <i className="material-symbols-outlined fs-xxl m-0">
                                {" "}
                                more_horiz{" "}
                              </i>
                            </button>
                            <ul className="dropdown-menu p-4 pt-2">
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    person_remove{" "}
                                  </i>
                                  <span>Unfollow</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  className="droplist d-flex align-items-center gap-2"
                                  href="#"
                                >
                                  <i className="material-symbols-outlined mat-icon">
                                    {" "}
                                    hide_source{" "}
                                  </i>
                                  <span>Hide Contact</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
=======
                        {followees.map((followee, index) => (
                          <div className="profile-area d-center position-relative align-items-center justify-content-between">
                            <div className="avatar-item d-flex gap-3 align-items-center">
                              <div className="avatar-item">
                                <img
                                  className="avatar-img max-un"
                                  src={followee.avatar ? followee.avatar :   "data:image/png;base64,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"}
                                  alt="avatar"
                                  width={50}
                                  height={50}
                                  style={{ borderRadius: "50px" }}
                                />
                              </div>
                              <div className="info-area">
                                <h6 className="m-0">
                                  <a
                                    href="public-profile-post.html"
                                    className="mdtxt"
                                  >
                                    {followee.name}
                                  </a>
                                </h6>
                              </div>
                            </div>
                          </div>
                        ))}
>>>>>>> sdakodo
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
