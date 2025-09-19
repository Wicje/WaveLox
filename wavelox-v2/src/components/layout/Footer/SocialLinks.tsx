import React from 'react';

const SocialLinks: React.FC = () => {
  return (
    <div className="text-white">
      <h4 className="font-bold mb-4">Social</h4>
      <div className="flex space-x-4">
        <img src="/icons/social/twitter.svg" alt="Twitter" width={24} height={24} />
        <img src="/icons/social/instagram.svg" alt="Instagram" width={24} height={24} />
        <img src="/icons/social/linkedin.svg" alt="LinkedIn" width={24} height={24} />
      </div>
    </div>
  );
};

export default SocialLinks;
