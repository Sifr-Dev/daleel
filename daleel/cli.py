# daleel prototype entry point (the search comparison).
import argparse
import sys


def main(argv=None):
    parser = argparse.ArgumentParser(prog="daleel")
    parser.add_argument("--version", action="store_true")
    args = parser.parse_args(argv)
    if args.version:
        print("daleel 0.1.0-proto")
    else:
        print("daleel: prototype ready")
    return 0


if __name__ == "__main__":
    sys.exit(main())
