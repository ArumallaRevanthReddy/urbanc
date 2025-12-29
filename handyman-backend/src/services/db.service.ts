import { PrismaClient } from '@prisma/client';
import { Service } from 'typedi';
import { HttpException } from '@/exceptions/httpException';

type CreateRowInput<T> = Omit<T, 'id'>;

@Service()
export class DBService {
  private prismaClient = new PrismaClient();

  public async findAll<T>(modelName: string): Promise<T[]> {
    const allRows: T[] = await this.prismaClient[modelName].findMany();
    return allRows;
  }

  public async findById<T>(modelName: string, id: number): Promise<T> {
    const row: T = await this.prismaClient[modelName].findUnique({ where: { id } });
    if (!row) throw new HttpException(409, `item with id ${id} in ${modelName} doesn't exist`);

    return row;
  }

  public async findByAttribute2<T>(modelName: string, data: object): Promise<T[]> {
    const conditionalArray = [];
    const attributes = Object.keys(data);
    attributes.forEach((attribute: string) => {
      const condition = {};
      condition[attribute] = data[attribute];
      conditionalArray.push(condition);
    });
    const rows: T[] = await this.prismaClient[modelName].findMany({ where: { AND: conditionalArray } });
    // if (rows.length === 0) throw new HttpException(409, `item in ${modelName} doesn't exist`);

    return rows;
  }

  public async findByAttribute<T>(modelName: string, data: object, include?: any): Promise<T[]> {
    const queryOptions: any = { where: { AND: this.getConditionalArray(data) } };

    if (include) {
      queryOptions.include = include;
    }
    const rows: T[] = await this.prismaClient[modelName].findMany(queryOptions);

    return rows;
  }

  public async findFirst<T>(modelName: string, data: object): Promise<T> {
    const row: T = await this.prismaClient[modelName].findFirst({ where: { AND: this.getConditionalArray(data) } });

    return row;
  }

  private getConditionalArray(data: object) {
    const conditionalArray = [];
    const attributes = Object.keys(data);
    attributes.forEach((attribute: string) => {
      const condition = {};
      condition[attribute] = data[attribute];
      conditionalArray.push(condition);
    });

    return conditionalArray;
  }

  public async findByCustomCondition<T>(modelName: string, condition: object): Promise<T[]> {
    const rows: T[] = await this.prismaClient[modelName].findMany({ where: condition });

    return rows;
  }

  public async create<T>(modelName: string, data: CreateRowInput<T>, uniqueAttributes: string[]): Promise<T> {
    const conditionalArray = [];
    uniqueAttributes.forEach((attribute: string) => {
      const condition = {};
      condition[attribute] = data[attribute];
      conditionalArray.push(condition);
    });
    const existingRows: T[] = await this.prismaClient[modelName].findMany({
      where: {
        AND: conditionalArray,
      },
    });
    if (existingRows.length !== 0) throw new HttpException(409, `item with given details already exists in ${modelName} to create`);
    // if (isTransaction) return this.prismaClient[modelName].create({ data });
    const createdRowData: T = await this.prismaClient[modelName].create({ data });
    return createdRowData;
  }

  public async updateById<T>(modelName: string, id: number, data: object): Promise<T> {
    const findUser: T = await this.prismaClient[modelName].findUnique({ where: { id } });
    if (!findUser) throw new HttpException(409, `item of ${id} in ${modelName} doesn't exist to update`);
    const updatedUserData = await this.prismaClient[modelName].update({ where: { id }, data });
    return updatedUserData;
  }

  public async update<T>(modelName: string, condition: object, data: object, isTransaction = false): Promise<T[]> {
    const findUser: T[] = await this.prismaClient[modelName].findMany({ where: condition });
    if (findUser.length === 0) throw new HttpException(409, `item of given ${Object.keys(condition)} in ${modelName} doesn't exist to update`);
    if (isTransaction) return this.prismaClient[modelName].updateMany({ where: condition, data });
    const updatedUserData: T[] = await this.prismaClient[modelName].updateMany({ where: condition, data });
    return updatedUserData;
  }

  public async delete<T>(modelName: string, id: number): Promise<T> {
    const existingRow: T = await this.prismaClient[modelName].findUnique({ where: { id } });
    if (!existingRow) throw new HttpException(409, `item of ${id} in ${modelName} doesn't exist to delete`);

    const deletedRow: T = await this.prismaClient[modelName].delete({ where: { id } });
    return deletedRow;
  }

  public async deleteByCondition<T>(modelName: string, condition: object): Promise<T[]> {
    const existingRow: T[] = await this.prismaClient[modelName].findMany({ where: condition });
    if (existingRow.length === 0) throw new HttpException(409, `item of ${condition} in ${modelName} doesn't exist to delete`);
    const deletedRows: T[] = await this.prismaClient[modelName].deleteMany({ where: condition });
    return deletedRows;
  }

  public async deleteByCustomCondition<T>(modelName: string, condition: object): Promise<T[]> {
    const deletedRows: T[] = await this.prismaClient[modelName].deleteMany({ where: condition });
    return deletedRows;
  }

  public async transaction<T>(writes: any[]): Promise<void> {
    await this.prismaClient.$transaction(writes);
  }
}
