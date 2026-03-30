import * as cheerio from 'cheerio';
import * as fs from 'fs';

const html = fs.readFileSync('padlet_source.html', 'utf-8');
const $ = cheerio.load(html);

const posts: any[] = [];

$('.surface-post').each((i, el) => {
    const subject = $(el).find('[data-testid="postSubject"]').text().trim();
    const body = $(el).find('[data-testid="postBody"]').text().trim();
    const img = $(el).find('img.image-thumbnail-image').attr('src');
    const color = $(el).attr('data-color') || 'default';
    
    // Find the section title
    const sectionId = $(el).attr('data-section-id');
    const sectionTitle = $(`#section-title-${sectionId} [data-testid="sectionTitleText"]`).text().trim();

    posts.push({
        subject,
        body,
        img,
        color,
        sectionTitle,
        sectionId
    });
});

fs.writeFileSync('extracted_posts.json', JSON.stringify(posts, null, 2));
console.log('Extracted ' + posts.length + ' posts');
