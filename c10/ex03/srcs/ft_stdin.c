#include "ft.h"

void	ft_stdin(t_app *self)
{
	int		size;
	char	buf[BUF_SIZE];

	size = read(STDIN, buf, BUF_SIZE);
	while (size > 0)
	{
		feed(self, buf, size);
		size = read(STDIN, buf, BUF_SIZE);
	}
}
