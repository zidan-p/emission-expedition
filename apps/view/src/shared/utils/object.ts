


/**
 * @todo find out when this code come from first. 
 * this section is gotten from my github repo, but I don't remember where it come from before that
 * @param obj 
 * @param parentKey 
 * @param result 
 * @returns 
 */
export function convertToArrayNotation(
  obj: Record<string, any>, 
  parentKey: string = '', 
  result: Record<string, any> = {}
): Record<string, any> {
  for (const key in obj) {
    if (key in obj) {
      const newKey = parentKey ? `${parentKey}[${key}]` : key;
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        convertToArrayNotation(obj[key], newKey, result);
      } else {
        result[newKey] = obj[key];
      }
    }
  }
  return result;
}


export function isEmpty(obj: object) {
  if(!obj) return true
  for (const i in obj) return false;
  return true;
}



