import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import { UpdateShortUrlDto } from './dto/update-short-url.dto';
import { nanoid } from 'nanoid';
import { Model } from 'mongoose';
import { ShortUrl } from './schemas/short-url.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Response } from 'express';

@Injectable()
export class ShortUrlService {
  constructor(
    @InjectModel(ShortUrl.name) private readonly shortUrlModel: Model<ShortUrl>,
  ) {}

  async create(input: CreateShortUrlDto) {
    const shortUrl = {
      url: input.url,
      shortId: nanoid(8),
      createdAt: new Date(),
      updatedAt: new Date(),
      visitCount: 0,
      visitHistory: [],
    };

    const createdShortUrl = await this.shortUrlModel.create(shortUrl);
    return { shortId: createdShortUrl.shortId };
  }

  async findAll() {
    return this.shortUrlModel.find();
  }

  async findOne(id: string, res: Response) {
    const shortUrl = await this.shortUrlModel.findOne({ shortId: id });

    if (!shortUrl) {
      throw new BadRequestException('Short URL not found');
    }
    console.log('Redirecting to:', shortUrl);

    await this.shortUrlModel.findOneAndUpdate(
      { shortId: id },
      {
        $inc: { visitCount: 1 },
        $push: { visitHistory: { createdAt: new Date() } },
      },
    );

    return res.redirect(shortUrl.url);
  }

  update(id: number, updateShortUrlDto: UpdateShortUrlDto) {
    return `This action updates a #${id} shortUrl`;
  }

  remove(id: number) {
    return `This action removes a #${id} shortUrl`;
  }
}
