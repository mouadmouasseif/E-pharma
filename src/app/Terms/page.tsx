// app/page.tsx
"use client";
import React from "react";
const TermsPage: React.FC = () => {
  return (
    
      <div className="container mx-auto p-6">
       
        <p className="mb-4">
          Welcome to our Terms and Conditions page. By accessing this website,
          you are agreeing to be bound by these terms and conditions of use,
          which together with our privacy policy govern [Your Company Name]'s
          relationship with you in relation to this website.
        </p>
        <h2 className="text-2xl font-semibold mb-2">1. Introduction</h2>
        <p className="mb-4">
          These terms apply to all visitors, users and others who wish to access
          or use the service.
        </p>
        <h2 className="text-2xl font-semibold mb-2">2. User Responsibilities</h2>
        <p className="mb-4">
          Users are responsible for their own conduct and any content that they
          provide.
        </p>
        <h2 className="text-2xl font-semibold mb-2">3. Intellectual Property</h2>
        <p className="mb-4">
          The service and its original content, features and functionality are
          and will remain the exclusive property of [Your Company Name].
        </p>
        <h2 className="text-2xl font-semibold mb-2">4. Governing Law</h2>
        <p className="mb-4">
          These terms shall be governed by and construed in accordance with the
          laws of [Your Country].
        </p>
        <h2 className="text-2xl font-semibold mb-2">5. Changes to Terms</h2>
        <p className="mb-4">
          We reserve the right, at our sole discretion, to modify or replace
          these terms at any time.
        </p>
        <h2 className="text-2xl font-semibold mb-2">6. Contact Us</h2>
        <p className="mb-4">
          If you have any questions about these terms, please contact us.
        </p>
      </div>
    
  );
};

export default TermsPage;
