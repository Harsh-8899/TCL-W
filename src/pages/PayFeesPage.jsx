import React from 'react';
import { Helmet } from 'react-helmet';
import Payment from '@/components/Payment';

const PayFeesPage = () => {
  return (
    <>
      <Helmet>
        <title>Pay Fees - Turbo Cricket League</title>
        <meta name="description" content="Complete your registration by paying the fees for the Turbo Cricket League. Secure your spot in the trials." />
      </Helmet>
      <div className="pt-20">
        <Payment />
      </div>
    </>
  );
};

export default PayFeesPage;