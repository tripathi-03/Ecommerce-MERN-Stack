// src/Components/Payment/DropInComponent.js
import React, { useEffect, useRef } from "react";
import dropin from "braintree-web-drop-in";

const DropInComponent = ({ authorization, onInstance }) => {
  const dropinContainer = useRef();

  useEffect(() => {
    let instance = null;

    if (!authorization) return;

    dropin.create(
      {
        authorization,
        container: dropinContainer.current,
        paypal: { flow: "vault" },
      },
      (error, dropinInstance) => {
        if (error) {
          console.error("❌ Braintree DropIn error:", error);
          return;
        }
        console.log("✅ DropIn initialized");
        instance = dropinInstance;
        onInstance(dropinInstance);
      }
    );

    return () => {
      if (instance) instance.teardown();
    };
  }, [authorization]);

  return <div ref={dropinContainer}></div>;
};

export default DropInComponent;
