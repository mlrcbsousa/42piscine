#include "ft.h"

void	ft_stdin(void)
{
	int		size;
	char	buf[BUF_SIZE + 1];

	while ((size = read(STDIN, buf, BUF_SIZE)))
	{
		buf[size] = 0;
		ft_putstr(buf);
	}
}
