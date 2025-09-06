import ip from "ip";

export const getLocalIP = (): string => {
  return ip.address(); 
};
