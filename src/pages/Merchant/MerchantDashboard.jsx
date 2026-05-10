import React from "react";
import Navbar from "../../components/Admin/Navbar";
import Sidebar from "../../components/Merchant/Sidebar";
import MerchantAnalytics from "../../components/Merchant/MerchantAnalytics";
import GrossVolumeGraph from "../../components/Merchant/GrossVolumeGraph";
import PaymentInsights from "../../components/Merchant/PaymentInsights";

const MerchantDashboard = () => (
  <div style={{ background: "var(--c-bg)", minHeight: "100vh" }}>
    <Sidebar>
      <Navbar title="Dashboard" />
      <main className="pt-20 px-6 pb-8 space-y-5">
        <MerchantAnalytics />
        <GrossVolumeGraph />
        <PaymentInsights />
      </main>
    </Sidebar>
  </div>
);

export default MerchantDashboard;
