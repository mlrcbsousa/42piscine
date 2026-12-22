#include "ft.h"

void	ft_display_file(char *filepath)
{
	int		size;
	int		fd;
	char	buf[BUF_SIZE + 1];

	if ((fd = open(filepath, O_RDONLY)) == -1)
		ft_putstr("Cannot read file.\n");
	else
	{
		while ((size = read(fd, buf, BUF_SIZE)))
		{
			buf[size] = 0;
			ft_putstr(buf);
		}
	}
	close(fd);
}
