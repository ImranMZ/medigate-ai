"""
MediGate AI — Edge Entry Point
Raspberry Pi 4 | Hospital Gate

Orchestrates the full AI pipeline:
Camera -> Detection -> Triage -> Display -> Notify
"""

import argparse
import sys
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s"
)
logger = logging.getLogger(__name__)


def main():
    parser = argparse.ArgumentParser(description="MediGate AI — Edge Node")
    parser.add_argument("--server", default="http://localhost:8000",
                        help="Backend server URL")
    parser.add_argument("--camera", type=int, default=0,
                        help="Camera index")
    parser.add_argument("--display", action="store_true", default=True,
                        help="Enable HDMI display")
    parser.add_argument("--voice", action="store_true", default=True,
                        help="Enable voice announcements")
    parser.add_argument("--pir-pin", type=int, default=17,
                        help="GPIO pin for PIR sensor")
    args = parser.parse_args()

    logger.info("MediGate AI Edge Node starting...")
    logger.info(f"Server: {args.server}")
    logger.info(f"Camera: {args.camera}")
    logger.info(f"Display: {args.display}")
    logger.info(f"Voice: {args.voice}")

    # TODO: Initialize camera
    # TODO: Initialize AI models
    # TODO: Initialize display
    # TODO: Initialize notifier
    # TODO: Run main loop

    logger.info("Edge node ready. Waiting for patients...")


if __name__ == "__main__":
    main()
