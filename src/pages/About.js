import React from "react";
import Layout from "./../components/Layout/Layout";
const About = () => {
  return (
    <Layout title={"About us - Ecommerce app"}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="/images/about.jpeg"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p className="text-justify mt-5">
          Welcome to Makers Market, your ultimate destination for unique, handcrafted items lovingly made by talented artisans. Our mission is to connect you with the finest homemade goods that tell a story of creativity, dedication, and passion. From exquisite jewelry and charming home decor to personalized gifts and eco-friendly products, every piece in our collection is carefully curated to ensure exceptional quality and authenticity. We believe in the beauty of craftsmanship and the joy of owning something truly special. By supporting Handmade Treasures, you're not just buying a product; you're embracing a tradition of artistry and supporting a community of skilled creators. Discover the magic of handmade and let your purchase make a meaningful impact.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;