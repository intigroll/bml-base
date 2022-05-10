export type Customer = {
  shortName: string;
  name: string;
  homeUri: string,
  roles: string[],
}

interface IconfigFile {
  instance: string;
  customers: Customer[];
}

export default IconfigFile;
