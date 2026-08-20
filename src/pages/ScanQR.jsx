import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode, Html5QrcodeScannerState } from "html5-qrcode";
import "./ScanQR.css";

export default function ScanQR() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    const qrCode = new Html5Qrcode("qr-reader");
    let stopped = false;

    async function cleanupCamera() {
      try {
        if (qrCode.getState() === Html5QrcodeScannerState.SCANNING) {
          await qrCode.stop();
        }
      } catch {
        // ignore
      }
      try {
        await qrCode.clear();
      } catch {
        // ignore
      }
    }

    function onScanSuccess(decodedText) {
      if (stopped) return;
      try {
        const url = new URL(decodedText);
        stopped = true;
        cleanupCamera().finally(() => navigate(url.pathname + url.search));
      } catch {
        // valid URL nahi tha, scanning jaari rakho
      }
    }

    async function init() {
      try {
        const cameras = await Html5Qrcode.getCameras();
        if (stopped) return; // cleanup already ho chuka, start hi mat karo

        if (!cameras || cameras.length === 0) {
          setError("No camera found on this device.");
          return;
        }

        const rearCamera =
          cameras.find((c) => /back|rear|environment/i.test(c.label)) ||
          cameras[0];

        await qrCode.start(
          { facingMode: "environment" },
          {
            fps: 15,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0,
          },
          onScanSuccess,
          (errMsg) => console.log("scan attempt:", errMsg),
        );

        // camera start hone ke baad bhi check karo -- agar isi beech
        // cleanup call ho chuka tha, turant band kar do
        if (stopped) {
          await cleanupCamera();
        }
      } catch (err) {
        if (!stopped) {
          setError("Could not start camera. Check permissions.");
        }
      }
    }

    init();

    return () => {
      stopped = true;
      cleanupCamera();
    };
  }, [navigate]);

  return (
    <div className="scan-view">
      <p className="page-eyebrow">QR Lookup</p>
      <h1 className="page-title">Scan Job Card QR</h1>
      <p className="page-sub">
        Point your camera at a printed job card tag to pull up its live status.
      </p>
      <div id="qr-reader" className="qr-reader-box" />
      {error && <p className="scan-error">{error}</p>}
    </div>
  );
}
