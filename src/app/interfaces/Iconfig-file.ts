type customer = {
  shortName: string;
  name: string;
  homeUri: string,
  roles: string[],
}

interface IconfigFile {
  instance: string;
  customers: customer[];
}

export default IconfigFile;
