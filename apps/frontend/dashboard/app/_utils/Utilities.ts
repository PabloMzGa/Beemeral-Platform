export function middleEllipsis(str: string, maxLength: number) {
    if (str.length <= maxLength) {
      return str;
    }

    var startPart = str.substring(0, maxLength / 2);
    var endPart = str.substring(str.length - maxLength / 2, str.length);

    return startPart + "..." + endPart;
  }
