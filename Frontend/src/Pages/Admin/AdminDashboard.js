import React from "react";
import AdminMenu from "../../Components/Layout/AdminMenu";
import Layout from "./../../Components/Layout/Layout";
import { useAuth } from "../../Context/auth";

const AdminDashboard = () => {
  const [auth] = useAuth();

  return (
    <Layout title="Admin Dashboard">
      <div className="container-fluid m-3 p-3 dashboard">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3">
            <AdminMenu />
          </div>

          {/* Admin Info */}
          <div className="col-md-9 d-flex justify-content-center">
            <div
              className="card p-4"
              style={{
                width: "100%",
                maxWidth: "600px",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h3 className="mb-3">Admin Name: {auth?.user?.name}</h3>
              <h4 className="mb-3">Admin Email: {auth?.user?.email}</h4>
              <h4 className="mb-3">
                Admin Contact: {auth?.user?.phone || "-"}
              </h4>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
