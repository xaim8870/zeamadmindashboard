import React from 'react';

const AdminOptions: React.FC = () => {
  return (
    <div className="admin-options-container">
      <h1>Admin Option Limited to Certain Providers</h1>
      <p>Providers: correct or note where they may correct or provide more output for AI model Correction</p>
      <ul>
        <li>Detailed Monitoring Data (Separate Page)</li>
        <li>Specialty Monitoring Data (Separate Page)</li>
        <li>Provider Selection and Treatment Options</li>
      </ul>
    </div>
  );
};

export default AdminOptions;